---
title: Abstraction & Interfaces
slug: abstraction-interfaces
section: java-core
description: Abstract classes, interfaces, implements, aur interface inheritance.
tags: [abstract, interface, implements]
---

## Introduction

Abstraction ka seedha matlab hai: jo use karega, usse kaam dikhao, tareeka chhupa do. Abhishek, jab aap UPI se paise bhejte ho, aap bank ke andar ka ledger nahi dekhte. Aap sirf itna kehte ho ki is amount ka charge ho. Java mein yeh idea do tools se likha jaata hai. Ek tool abstract class hai. Doosra tool interface hai.

Is chapter mein teen sawal hain. Abstract class kis cheez ko adhoora chhod deti hai, aur child class us adhoore method ko kaise poora karti hai? Interface ek contract kaise banata hai, aur `implements` us contract ko class se kaise jodta hai? Ek interface doosre interface ko extend kare to class pe kitne methods ka bojh aata hai?

Backend code mein yeh roz ka faisla hai. Order ka handler ko yeh pata hona chahiye ki payment charge ho sakti hai. Us handler ke andar UPI ka rule aur Card ka fee rule copy mat karo. UPI amount ko waise ka waisa charge karta hai. Card us amount pe flat fee jodta hai. Dono ko ek `Payment` type ke peeche rakhoge to naya mode aane pe purana caller nahi tutega. Yahi abstraction ki keemat hai.

Pehle har program ko aise padho jaise aap khud likh rahe ho. Output soch lo. Phir neeche diya hua output se match karo. Sirf definition yaad rakhne se haath ko interface likhna nahi aata.

## 1. Abstraction

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: charge ka naam dikha hai aur fee ka hisaab andar chhupa hai.
en: Google Maps shows the name charge and hide the fee formula inside. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Hide the how
subtitle: Jaise Google Maps caller ko sirf charge dikhaye
nodes: Caller | charge | Fee
captions: outside | method name | hidden rule
pill: ok | abstracted
step: 2. Caller charge maange | Side ka formula bahar nahi aata | focus: 1
step: 3. Fee andar badle | Jo lines charge call karti hain woh nahi badalti | focus: 2
step: 1. Caller | "Hide the how" mein Caller pehla stop hai, charge se pehle. Neeche likha "outside" batata hai ki is stop pe kya dekhna hai: Caller ka matlab yahan outside hai. | focus: 0
:::

### 1.1 Hide the how

:::steps
title: Hide the how
subtitle: Jaise Hide the how ko chhote example se trace karo
nodes: side * side | Square | area() | Card
captions: shuru | check | result | edge
pill: ok | trace
step: 1. side * side | Abstraction ek design ka faisla hai. | focus: 0
step: 2. Square | Woh pehle soch hai, baad mein keyword. | focus: 1
step: 3. area() | Aap decide karte ho ki bahar wale code ko kaun sa naam dikhega, aur kaun sa hisaab andar rahega. | focus: 2
step: 4. Card | Yeh hisaab ke andar rehna chahiye. | focus: 3
:::

Abstraction ek design ka faisla hai. Woh pehle soch hai, baad mein keyword. Aap decide karte ho ki bahar wale code ko kaun sa naam dikhega, aur kaun sa hisaab andar rahega. Square ka area `side * side` hai. Yeh hisaab `Square` ke andar rehna chahiye. Bahar wala code sirf `area()` maange. Use side ka formula yaad rakhne ki zaroorat nahi.

Soch ko ek counter pe le aao. Cashier se aap yeh nahi kehte ki drawer ka kaun sa slot kholo. Aap kehte ho ki 200 ka bill lo. Cashier UPI se le ya Card se le, aapki line wahi hai: charge karo. Card pe 10 rupaye ki fee andar judti hai. Woh fee cashier ka rule hai, customer ki di hui line nahi. Code mein bhi caller ko fee ka formula mat thamao. Caller ko method do.

Is chhupane se do faayde hain. Pehla, caller chhota rehta hai. Doosra, rule badalne pe aap ek jagah edit karte ho. Card ki fee 10 se 15 ho jaye to `Card` ka method badlega. Jo lines `charge` call karti hain, woh nahi badlengi. Backend mein yahi farak ek chhoti class aur ek bikhri hui file mein dikhta hai. Bikhri file mein formula paanch jagah copy hota hai, aur ek jagah purana reh jaata hai.

Abstraction ka matlab yeh nahi ki aap code ko itna chhupa do ki padhne wala kho jaye. Naam saaf rakho. `charge` achha naam hai, kyunki woh kaam batata hai. `doStuff` bura naam hai, kyunki woh kaam chhupa deta hai aur matlab bhi chhupa deta hai. Chhupana andar ke steps ka hai. Naam bahar ke iraade ka hai.

### 1.2 Abstract class

Abstract class ek adhoori class hai. Usme koi method bina body ke ho sakta hai. Us method pe `abstract` likha hota hai. Class pe bhi `abstract` likha hota hai. Compiler ka rule seedha hai: jiska method adhoora hai, us class ka object `new` se nahi banega. Adhoora object chalta nahi, kyunki JVM ko us method ka body nahi milega.

`Shape` yahi karti hai. `area` ka body nahi hai, sirf yeh wada hai ki koi number return hoga. `Square` us class ko extend karta hai aur `area` ka body likhta hai. `side * side` yahin rehta hai. `Shape` ko area ka formula nahi pata, aur hona bhi nahi chahiye, kyunki circle ka formula alag hota, square ka alag.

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

`main` ek `Square` banata hai jiski side 6 hai. Variable ka type `Shape` hai. Object asal mein `Square` hai. `shape.area()` chalte waqt `Square` wala body chalta hai, isliye `6 * 6` yani 36 print hota hai. Variable ka type batata hai ki kaun se methods call ho sakte hain. Object ka class batata hai ki method ka kaun sa body chalega.

`new Shape()` is file mein allowed nahi hai. Aap yeh line soch ke dekh sakte ho, compiler rok dega.

```text
Shape broken = new Shape();
```

Variable phir bhi `Shape` type ka ho sakta hai, jaise upar hai. Yeh abstract type ko ek handle ki tarah use karta hai. Handle pe `area()` likha hai. Pakad mein `Square` hai.

Abstract method ko child likhe, ya khud bhi abstract rahe. `Square` abstract nahi hai, isliye usne `area` likh diya. Agar `Square` bhi `area` na likhe, to `Square` pe bhi `abstract` lagana padega, aur phir `new Square` bhi band ho jayega. Chain tab tak chalti hai jab tak koi concrete class body na de.

Is program mein `area` pe `public` nahi hai. Dono classes ek hi file mein hain, ek hi package mein. Abstract class ke method pe access aap khud chunte ho. Woh interface jaisa automatic public nahi hota. `private` abstract method nahi ban sakta, kyunki child use dekh hi nahi payega. `final` abstract method bhi nahi ban sakta, kyunki `final` ka matlab hai override band, aur abstract method ka matlab hai override zaroori.

Abstract class ke andar ordinary fields, constructor, aur ordinary methods bhi ho sakte hain. `Square` ka constructor `side` ko `this.side` mein rakhta hai. Parent ke paas shared code rakhna tab sahi hai jab saari child classes sach mein woh state use karein. Sirf ek khali wada chahiye ho to agla hissa, interface, zyada seedha hai.

> Yaad rakho: abstract class ka object nahi banta. Variable us type ka ho sakta hai. Asal object us child ka hota hai jisne adhoore method ka body likha hai.

## 2. Interfaces in Java

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: uPI aur card ko ek Payment interface ke peeche rakhta hai.
en: Zomato keeps UPI and card behind one Payment interface. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: One Payment contract
subtitle: Jaise Zomato UPI aur card ko Payment maan le
nodes: Payment | UPI | Card
captions: interface | implements | implements
pill: ok | charged
step: 1. Dono charge likhte hain | Contract ka naam same hai | focus: 0
step: 2. Object badalta hai | UPI 200 deta hai aur card 210 | focus: 1
step: 3. Card | "One Payment contract" mein Card aakhri stop hai, UPI ke baad. Neeche likha "implements" batata hai ki is stop pe kya dekhna hai: Card ka matlab yahan implements hai. | focus: 2
:::

### 2.1 Interface methods

:::steps
title: Interface methods
subtitle: Jaise Interface methods ko chhote example se trace karo
nodes: Payment | int charge(int amount) | public | abstract
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Payment | Interface ek contract hai. | focus: 0
step: 2. int charge(int amount) | Usme aap method ka naam, parameters, aur return type likhte ho. | focus: 1
step: 3. public | Jo class yeh contract legi, woh body likhegi. | focus: 2
step: 4. abstract | UPI is kaam ko ek tareeke se karega. | focus: 3
:::

Interface ek contract hai. Usme aap method ka naam, parameters, aur return type likhte ho. Jo class yeh contract legi, woh body likhegi. `Payment` ek aisa contract hai. Usme ek hi kaam hai: `int charge(int amount)`. UPI is kaam ko ek tareeke se karega. Card doosre tareeke se. Dono ko manzoor hai, asal contract same hai.

Interface ke method pe aap `public` aur `abstract` na bhi likho, compiler unhe laga deta hai. Bina body wala method public hota hai aur abstract hota hai. Yeh default hai. Lambi likhai aur chhoti likhai ka matlab same hai.

```text
int charge(int amount);
public abstract int charge(int amount);
```

Dono lines ek hi wada hain. Is chapter ke programs chhoti likhai use karte hain. Padhte waqt aap `public abstract` ko maan ke padho, chahe woh screen pe na dikhe.

Interface ke field pe bhi default hota hai. Field `public static final` hoti hai. Woh ek constant hai, har object ki alag copy nahi. Aap `int FEE = 10` likho ya `public static final int FEE = 10` likho, matlab ek hai. Constant ko baad mein badla nahi ja sakta. Isliye interface mein payment ka changing balance mat rakho. Balance ek object ka data hai. Interface pe fee ka fixed number reh sakta hai, aur woh bhi tab jab woh sach mein constant ho.

Java 8 ke baad interface mein `default` method bhi ho sakta hai, jiske paas chhota body hota hai. Yeh tab kaam aata hai jab purane contracts pe naya optional kaam jodna ho. Is chapter ke teeno programs mein methods bina body ke hain. Unka matlab wahi public abstract wada hai. Class ko body dena hi padega. Default method ko baad ke chapter ka topic maan ke aage badho, taaki abhi ka rule dhundhla na ho.

Interface ka object `new Payment()` se nahi banta. Interface ka constructor nahi hota. Woh data ka dabba nahi hai. Woh naam ka list hai jo class ko likhna hai.

### 2.2 implements

`implements` woh keyword hai jo class ko interface se jodta hai. `class Upi implements Payment` padhte hi yeh samajh lo: `Upi` ne `charge` likhne ka wada kiya hai. Wada tootega to file compile nahi hogi. Yeh abstract class wale `extends` se alag keyword hai. Class interface ko extend nahi karti. Woh use implement karti hai.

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

Pehli line `Upi` banati hai aur use `Payment` variable mein rakhti hai. `charge(200)` UPI wala body chalta hai, jo amount ko waise ka waisa return karta hai. Print 200 hai. Phir usi variable mein `Card` aa jaata hai. Ab `charge(200)` Card wala body chalta hai. `200 + 10` yani 210 print hota hai. Variable ka type nahi badla. Object badla. Call ka result object ke hisaab se badla.

`Upi` aur `Card` dono methods pe `public` likha hai. Yeh optional sajaawat nahi hai. Interface ka method public hai, chahe aapne interface mein `public` na likha ho. Class us method ko chhupa nahi sakti. Bina `public` ke yeh method package-private ban jayega, jo public se kamzor hai. Compiler ise rokta hai. Error ka matlab hota hai: aap contract ki visibility ghata rahe ho. Bahar ka code `Payment` se `charge` call kar sake, isliye asal method bhi public hona chahiye.

Ek class kai interfaces implement kar sakti hai. Java mein yeh allowed hai. Naam comma se likhte ho.

```text
class Card implements Payment, Receipt {
}
```

`Card` ko `Payment` ke saare methods bhi likhne padenge aur `Receipt` ke saare methods bhi. Agar dono interfaces mein `charge(int)` same signature se ho, to ek hi method dono contracts ko poora kar deta hai. Agar signatures alag hon, to alag methods likho. Yeh tab kaam aata hai jab ek class kai roles nibhati hai: charge karna alag role hai, receipt nikalna alag role hai.

Java class kai classes extend nahi karti. Ek class ka ek hi parent class hota hai. Yeh line compile nahi hoti.

```text
class Card extends Upi, Audit {
}
```

Do parent classes mein same naam ke methods aur alag fields ho sakte hain. Language ne yeh jhanjhat class inheritance mein allow nahi ki. Kai contracts chahiye hon to interfaces use karo. Shared state chahiye ho to ek parent class rakho, ya ek object ke andar doosra object rakho. Card ke paas ek alag fee calculator object ho sakta hai. Usse Card ko doosri class ka beta banne ki zaroorat nahi.

`Checkout` isi rule ka chhota model hai. `main` ko `Upi` aur `Card` ka formula nahi pata. Use `Payment` pata hai. Kal ko koi `NetBank` class `Payment` implement kare, to `main` ka variable usse bhi pakad sakta hai, bas `charge` likha hona chahiye.

## 3. Inheritance in interfaces

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ek payment contract ko doosre contract ke upar chadha hai.
en: Swiggy stacks one payment contract on top of another contract. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Contract on contract
subtitle: Jaise Swiggy printable slip ko readable contract se jode
nodes: Readable | Printable | Note
captions: parent interface | child interface | class
pill: ok | both
step: 2. Printable Readable extend kare | read ka wada saath aa jaata hai | focus: 1
step: 3. Note dono methods likhe | read aur print dono print hote hain | focus: 2
step: 1. Readable | "Contract on contract" mein Readable pehla stop hai, Printable se pehle. Neeche likha "parent interface" batata hai ki is stop pe kya dekhna hai: Readable ka matlab yahan parent interface hai. | focus: 0
:::

### 3.1 interface extends interface

:::steps
title: interface extends interface
subtitle: Jaise interface extends interface ko chhote example se trace karo
nodes: extends | implements | Printable extends Readable | Printable
captions: shuru | check | result | edge
pill: ok | trace
step: 1. extends | Interface doosre interface ko extend kar sakta hai. | focus: 0
step: 2. implements | ka matlab hai: jo hai, woh bhi hai. | focus: 1
step: 3. Printable extends Readable | ka wada automatically ke saath aa jaata hai, aur ka naya wada jud jaata hai. | focus: 2
step: 4. Printable | Expected output sirf implement karta hai. | focus: 3
:::

Interface doosre interface ko extend kar sakta hai. Yahan keyword `extends` hai, `implements` nahi. `implements` class ka kaam hai. `Printable extends Readable` ka matlab hai: jo `Printable` hai, woh `Readable` bhi hai. `read` ka wada automatically `Printable` ke saath aa jaata hai, aur `print` ka naya wada jud jaata hai.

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

`Note` sirf `Printable` implement karta hai. Phir bhi uske paas `read` bhi hai aur `print` bhi. `read` parent interface se aaya. `print` `Printable` ka apna method hai. Dono bodies `Note` mein hain, dono public hain, aur dono ek short word return karte hain. Output pehli line `read` hai, doosri line `print` hai.

Agar `Note` sirf `print` likhe aur `read` bhool jaye, to compile ruk jayega. Parent contract gayab nahi hota. Yeh bhoolne wali galti tabs aur menus wale code mein hoti hai, jahan ek interface doosre pe chadha hota hai aur class sirf sabse upar wala method likh deti hai.

Ek interface kai interfaces extend kar sakta hai. Class wali limit yahan nahi hai.

```text
interface Printable extends Readable, Sharable {
}
```

`Printable` ab teeno ka union hai: apne methods, `Readable` ke methods, aur `Sharable` ke methods. Jo class `Printable` implement karegi, woh poori list likhegi. `NoteDemo` ek parent se kaam chala ke idea dikhata hai. Interview mein yeh line yaad rakhni hai: class ek class extend karti hai, interface kai interfaces extend kar sakta hai, class kai interfaces implement kar sakti hai.

Variable ko parent interface pe bhi rakh sakte ho. `Readable page = new Note();` tab `page.read()` chalega. `page.print()` nahi chalega, kyunki `Readable` ke type pe `print` dikhta hi nahi. Object ke paas method hai, par variable ka type use chhupa deta hai. Call tabhi likho jab type pe woh method ho. Yeh wahi rule hai jo `Shape shape` pe `area` ko allow karta hai, kyunki `area` `Shape` pe likha hai.

### 3.2 Abstract class versus interface

:::steps
title: Abstract class versus interface
subtitle: Jaise Abstract class versus interface ko chhote example se trace karo
nodes: new | Square | Shape | extends
captions: shuru | check | result | edge
pill: ok | trace
step: 1. new | Dono tools kaam chhupate hain. | focus: 0
step: 2. Square | Dono ka seedha object nahi banata. | focus: 1
step: 3. Shape | Farak unke iraade mein hai. | focus: 2
step: 4. extends | Abstract class ek family ka parent hai. | focus: 3
:::

Dono tools kaam chhupate hain. Dono ka `new` seedha object nahi banata. Farak unke iraade mein hai. Abstract class ek family ka parent hai. Interface ek role ka contract hai. `Square` ek `Shape` hai, isliye `extends` theek baithta hai. `Upi` aur `Card` ek dusre ke parent nahi hain. Dono sirf charge kar sakte hain, isliye `Payment` ek interface hai.

| Sawal | Abstract class | Interface |
| --- | --- | --- |
| Object `new` se | nahi banta | nahi banta |
| Class ka relation | ek class extend | kai interfaces implement |
| Interface ka relation | class use implement kar sakti hai | kai interfaces extend |
| Fields | instance fields allowed | public static final |
| Methods | abstract ya ordinary | bina body wale public abstract |
| Constructor | ho sakta hai | nahi hota |

Abstract class tab chuno jab children ke beech shared state ho. Har shape ke paas naam ho, ya har shape ke paas ek common helper ho jo units badalta ho. Woh helper parent mein ordinary method ban sakta hai, aur `area` abstract reh sakta hai. Interface tab chuno jab alag families ko ek hi kaam chahiye. UPI ek payment rail hai. Card doosri rail hai. Inka shared object tree banana zabardasti hoga. Contract enough hai.

Ek class ek saath dono kar sakti hai. Woh ek abstract ya concrete parent extend kare, aur kai interfaces implement kare.

```text
class Card extends Audit implements Payment, Receipt {
}
```

`Audit` shared logs ka parent ho sakta hai. `Payment` aur `Receipt` roles hain. Yeh roz ka backend shape hai: ek parent, kai contracts. Galat shape yeh hai ki aap `Payment` ko class bana do aur `Upi` aur `Card` dono ko uska beta bana do jab unke beech koi shared field hi nahi. Usse tree gehra ho jaata hai aur test mein bekaar parents khade rehte hain.

Ek aur practical rule. Interface ke method ka naam caller ki bhasha mein rakho, implementation ki bhasha mein nahi. `charge` theek hai. `chargeThroughBankSwitch` interface pe bura hai, kyunki doosra implementation bank switch use hi nahi karta. Andar ka tareeka class mein raho. Bahar sirf wada raho.

Jab compile error aaye ki method missing hai, to interface ki poori chain padho. `Note` pe error aaya to sirf `Printable` mat dekho. `Readable` bhi dekho. Jab error aaye ki weaker access, to implementing method pe `public` lagao. Jab error aaye ki class cannot extend more than one class, to doosre parent ko interface banao, ya us parent ka object field banao. Yeh teen errors is chapter ke teen rules ki ulat side hain.

## Summary

- **1. Abstraction.** Aap decide karte ho ki bahar wale code ko kaun sa naam dikhega, aur kaun sa hisaab andar rahega.
- **2. Interfaces in Java.** Usme aap method ka naam, parameters, aur return type likhte ho.
- **3. Inheritance in interfaces.** Interface doosre interface ko extend kar sakta hai.
- abstract class ka object nahi banta. Variable us type ka ho sakta hai. Asal object us child ka hota hai jisne adhoore method ka body likha hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `ShapeDemo` mein `Shape shape = new Square(6)` allowed hai, aur `new Shape()` allowed kyun nahi hai?

:::answer
**Jawab:** `Shape shape = new Square(6)` allowed hai kyunki variable abstract type ka ho sakta hai aur object concrete Square ka hai. `new Shape()` allowed nahi, kyunki `Shape` ka `area` adhoora hai aur uska object nahi banta.

1. Abstract class ka matlab hai class adhoori hai. `area` pe body nahi, sirf yeh wada ki ek `int` return hoga.
2. `new Shape()` compiler rok deta hai. JVM ko us method ki body nahi milti, isliye adhoora object chal hi nahi sakta.
3. `new Square(6)` Square banata hai. Square ne `area` likh diya, `side * side`. Yeh object poora hai.
4. Variable ka type `Shape` hai, to aap `area()` call kar sakte ho. Run pe body Square ki chalti hai. `6 * 6` se `36`.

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

**Edges:** `new Square(0)` object banata hai aur `area` `0` deta hai. `new Square(1)` `1` deta hai. Square bhi `area` na likhe to Square ko bhi `abstract` banana padega, aur `new Square` band ho jayega. `shape` `null` ho to `area()` crash karta hai. Do Square objects, side `6` aur side `6`, dono `36` dete hain, objects alag rehte hain.
:::

2. `Square` ka `area` 6 side pe 36 kyun deta hai? Formula kis class ke andar hai?

:::answer
**Jawab:** Side `6` pe `area` `36` hai kyunki Square `side * side` karta hai. Formula Square ke andar hai. `Shape` ke paas formula nahi hai.

1. `new Square(6)` field `side` mein `6` rakhta hai. `this.side = side` wahi assignment hai.
2. `shape` ka type `Shape` hai. `Shape` sirf itna kehti hai ki `area()` ek number dega. Body wahan khali hai.
3. Call `shape.area()` object ki class dekhti hai. Object `Square` hai, `getClass().getSimpleName()` wahi naam deta hai.
4. Square ki body `6 * 6` karti hai. `36` print hota hai. Circle ka formula yahan nahi hai, aur Shape use jaanti bhi nahi.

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

**Edges:** Side `0` pe area `0` hai, formula wahi Square mein. Side `1` pe area `1`. Negative side, jaise `-6`, `36` hi degi, kyunki minus guna minus plus hota hai. `null` shape pe `area()` crash karti hai. Do alag formulas tab aayenge jab doosri child class apni body likhe. Ek hi Square do baar `36` dega.
:::

3. Interface ke method pe `public` aur `abstract` na likho to compiler unhe kaun sa access aur kaun sa type de deta hai?

:::answer
**Jawab:** Interface ke method pe `public` aur `abstract` na likho to compiler unhe khud laga deta hai. Bina body wala method public hota hai aur abstract hota hai.

1. Interface ek contract hai. Contract ka matlab hai method ka naam, parameters, aur return type. Body class likhegi.
2. `int charge(int amount);` chhoti likhai hai. Compiler use `public abstract int charge(int amount);` ki tarah padhta hai.
3. Public ka matlab hai method bahar se call ho sake. Abstract ka matlab hai is interface ke paas body nahi, class ko deni hogi.
4. `Upi` ne `public int charge` likha aur `amount` wapas kiya. `method.charge(200)` `200` deta hai. Bina `public` ke class ka method kamzor ho jaata, compiler rokta hai.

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

**Edges:** Amount `0` pe UPI `0` deta hai. Amount `1` pe `1`. `new Payment()` compile nahi hota, interface ka object nahi banta. `method` `null` ho to `charge` crash karta hai. Do classes same contract likhen to dono ke methods public hone chahiye, chahe interface pe `public` dikhe ya na dikhe.
:::

4. Interface ka field ordinary instance field kyun nahi hota? `public static final` ka matlab apne shabdon mein likho.

:::answer
**Jawab:** Interface ka field ordinary instance field nahi hota. Compiler use `public static final` bana deta hai: ek shared constant, har object ki alag copy nahi, aur baad mein assignment band.

1. `int FEE = 10` aur `public static final int FEE = 10` ka matlab ek hai jab yeh interface ke andar ho.
2. Public ka matlab hai naam bahar se dikhe. Static ka matlab hai value class ya interface pe ek baar hai, object pe nahi. Final ka matlab hai doosri assignment compile nahi hogi.
3. `Payment.FEE` seedha `10` padhta hai. Koi `new` zaroori nahi, kyunki yeh object ka data nahi hai.
4. `Payment.FEE = 11` compiler rokta hai. Badalta balance interface pe mat rakho. Balance object ka data hai.

```java AbsFieldAnswer.java run
public class AbsFieldAnswer {
    interface Payment {
        int FEE = 10;
    }

    public static void main(String[] args) {
        // FEE is one shared constant, read through the interface name
        System.out.println(Payment.FEE);
    }
}
```

**Expected output**

```output
10
```

**Edges:** `FEE` `0` ho to read `0` hai, phir bhi badal nahi sakta. Do variables `Payment.FEE` padhein to dono `10` dekhte hain, copy do nahi. `null` object is constant ko nahi mitaata. Instance field chahiye ho to woh class mein rakho, interface mein nahi. Do interfaces same naam ka constant rakh sakte hain, par ek class unhe mix kare to naam clearly `Payment.FEE` likho.
:::

5. `Checkout` mein pehla print 200 hai aur doosra 210. Variable ka type dono baar `Payment` hai, phir result alag kyun hai?

:::answer
**Jawab:** Pehla print `200` hai aur doosra `210`, kyunki variable ka type dono baar `Payment` hai par object badal gaya. UPI amount wapas karta hai, Card `10` jodta hai.

1. `Payment method = new Upi()` variable `Payment` rakhta hai aur object UPI banata hai.
2. `method.charge(200)` object ki body chalata hai. UPI `return amount` karti hai. `200` print hota hai.
3. `method = new Card()` usi variable ko naye object pe le jaata hai. Type ab bhi `Payment` hai.
4. `method.charge(200)` ab Card ki body hai. `200 + 10` se `210`. Type nahi badla. Object badla, isliye result badla.

```java AbsPayAnswer.java run
public class AbsPayAnswer {
    interface Payment {
        int charge(int amount);
    }

    static class Upi implements Payment {
        public int charge(int amount) {
            return amount;
        }
    }

    static class Card implements Payment {
        public int charge(int amount) {
            return amount + 10;
        }
    }

    public static void main(String[] args) {
        // same Payment variable, two objects, two bodies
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

**Edges:** Amount `0` pe UPI `0` deta hai aur Card `10`. Amount `1` pe UPI `1` aur Card `11`. `method` `null` ho to `charge` crash karta hai. Do baar UPI assign karoge to dono prints `200` rahenge. Card ki fee `10` yahan fixed hai. Doosra amount `200` hi hai, fee alag se amount ko double nahi karti.
:::

6. `Note` sirf `Printable` implement karta hai, phir bhi `read` kyun likhna padta hai?

:::answer
**Jawab:** `Note` sirf `Printable` implement karta hai, phir bhi `read` likhna padta hai kyunki `Printable` ne `Readable` extend kiya hai. `read` ka wada `Printable` ke saath aa jaata hai.

1. `Readable` ka method `read` hai. `Printable extends Readable` ka matlab hai jo Printable hai woh Readable bhi hai.
2. `print` naya wada hai. `read` purana wada hai jo child interface pe chala aata hai.
3. `class Note implements Printable` dono methods maangta hai. Sirf `print` likhoge to compile rukega, `read` missing hai.
4. Note dono bodies deta hai. `note.read()` `"read"` aur `note.print()` `"print"`.

```java AbsNoteAnswer.java run
public class AbsNoteAnswer {
    interface Readable {
        String read();
    }

    interface Printable extends Readable {
        String print();
    }

    static class Note implements Printable {
        public String read() {
            return "read";
        }

        public String print() {
            return "print";
        }
    }

    public static void main(String[] args) {
        // Printable includes Readable, so Note must supply read as well as print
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

**Edges:** `read` khali string return kare to print `""` hoga, method phir bhi likhni padegi. Ek hi method likho aur doosri chhod do to compile fail. `note` `null` ho to dono calls crash karti hain. Do Note objects dono methods de sakte hain. `Readable` ko alag implement karoge to sirf `read` chahiye, `print` nahi.
:::

7. Ek class do classes extend kyun nahi kar sakti, aur do interfaces implement kaise kar sakti hai?

:::answer
**Jawab:** Ek class do classes extend nahi kar sakti, kyunki Java class pe ek hi parent rakhti hai. Do interfaces implement ho sakti hain, kyunki woh do contracts hain, do parent classes nahi.

1. `class Card extends Upi, Audit` compile nahi hoti. Do parents mein same naam ke methods aur alag fields ho sakte hain. Language yeh class inheritance mein allow nahi karti.
2. `class Card implements Payment, Receipt` allowed hai. Card ko `charge` bhi likhna hai aur `slip` bhi.
3. `charge(200)` Card ki body `200 + 10` se `210` deti hai. `slip()` `"slip"` deti hai.
4. Shared state chahiye ho to ek parent class rakho, ya ek object ke andar doosra object rakho. Doosra contract interface se aata hai.

```java AbsTwoAnswer.java run
public class AbsTwoAnswer {
    interface Payment {
        int charge(int amount);
    }

    interface Receipt {
        String slip();
    }

    static class Card implements Payment, Receipt {
        public int charge(int amount) {
            return amount + 10;
        }

        public String slip() {
            return "slip";
        }
    }

    public static void main(String[] args) {
        // one class may implement two interfaces; it may extend only one class
        Card card = new Card();
        System.out.println(card.charge(200));
        System.out.println(card.slip());
    }
}
```

**Expected output**

```output
210
slip
```

**Edges:** Sirf `Payment` implement karoge to `slip` nahi milta. Dono interfaces same `charge(int)` rakhen to ek method dono contracts poore kar sakta hai. `card` `null` ho to dono calls crash karti hain. Do Card objects alag hain, fee dono pe `10` hai kyunki body same hai. Ek class ek class extend karke saath mein kai interfaces implement kar sakti hai. Do `extends` ek saath nahi.
:::

## Assignment

`FeeCheck.java` likho. Ek interface `Payment` rakho jiska method `int charge(int amount)` ho. Do classes banao, `Upi` aur `Card`. Dono `Payment` implement karein. UPI wala `charge` amount ko waise ka waisa return kare. Card wala `charge` amount mein ek flat fee jode. Fee ka number aap choose karo, aur use ek hi jagah rakho.

`main` mein variable ka type `Payment` rakho. Pehle usme UPI ka object daalo aur 500 pe `charge` print karo. Phir usi variable mein Card ka object daalo aur 500 pe `charge` print karo. Card ki line UPI wali line se fee jitni badi honi chahiye.

Rules:

- `new Payment()` mat likhna. Woh compile nahi hoga, aur assignment ka point bhi yahi hai.
- Implementing methods `public` rakho.
- Fee ka formula sirf `Card` ke andar rakho. `main` ke andar `500 + 10` jaisa hisaab mat kholo.
- Abstract class se yeh assignment mat badal dena. Yahan interface aur `implements` ka practice hai.
- Program compile ho, aur do lines print kare.

Bonus: ek chhota interface `Receipt` banao jisme `String slip()` ho, aur `Card` use bhi implement kare. `main` mein slip ko tabhi call karna jab variable ka type `Receipt` ho, ya jab variable `Card` ho. `Payment` wale variable pe `slip` call karke dekho ki compiler kya kehta hai, phir us line ko hata dena.

## Q&A

:::qa
Abstract class aur interface mein farak kya hai?
---
Abstract class ek parent class hai. Uske paas fields, constructor, ordinary methods, aur abstract methods ho sakte hain. Aap uska object seedha nahi banate. Child class abstract methods ka body likhti hai. `Square` isliye `Shape` ko extend karta hai, kyunki square ek shape hai aur area ka formula child ke paas hai.

Interface ek contract hai. Bina body wale methods public aur abstract hote hain, aur fields public static final hote hain. Class use `implements` karti hai. UPI aur Card ek dusre ke parent nahi hain, dono `Payment` ka role nibhate hain. Shared state ho to abstract class socho. Alag types pe ek hi kaam chahiye ho to interface socho.
:::

:::qa
Interface ke method pe class public kyun lagati hai?
---
Interface ka method public hota hai, chahe aap interface mein `public` likho ya na likho. Yeh compiler ka default hai. Class jab us method ko implement karti hai, woh visibility kam nahi kar sakti. Bina `public` ke method package-private ban jaata hai, aur woh public contract se chhota hai.

`Upi` aur `Card` dono mein `public int charge` isi wajah se hai. Compiler ki error "weaker access" isi rule ko bolti hai. Field ka default alag hai: interface ka field public static final hota hai, yani constant. Use object ka private balance mat banao.
:::

:::qa
Ek class kai interfaces implement kar sakti hai. Kai classes extend kyun nahi kar sakti?
---
Java mein class ka ek hi parent hota hai. Do parent classes mein same naam ke methods aur alag fields ho sakte hain, aur language us jhanjhat ko class inheritance mein allow nahi karti. Isliye `extends` ke baad ek hi class ka naam aata hai. `Card extends Upi, Audit` compile nahi hota.

Kai roles ke liye interfaces hain. `class Card implements Payment, Receipt` allowed hai. Card dono contracts ke methods likhega. Interface khud kai interfaces extend kar sakta hai, jaise `Printable extends Readable`. Rule yeh hai: class pe ek parent class, class pe kai interfaces, interface pe kai parent interfaces.
:::

:::qa
Abstract class ya interface ka object seedha kyun nahi banta?
---
Abstract class mein koi method bina body ke ho sakta hai. Us object pe woh method call ho jaye to JVM ke paas chalane ko kuch nahi hai. Isliye `new Shape()` band hai. Interface ka object isliye nahi banta kyunki interface data ka dabba nahi hai. Uske paas constructor nahi hota, aur uske methods ka body class mein hota hai.

Variable phir bhi un types ka ho sakta hai. `Shape shape = new Square(6)` aur `Payment method = new Upi()` dono isi pattern ke hain. Type wada dikhata hai. Object wada poora karta hai. `main` formula nahi jaanta, phir bhi `area` ya `charge` call kar sakta hai.
:::

:::qa
Checkout mein same Payment variable 200 aur 210 kyun print karta hai?
---
Pehle variable `Upi` ko pakadta hai. `Upi.charge` amount return karta hai, isliye 200 print hota hai. Phir usi variable mein `Card` daala jaata hai. `Card.charge` amount mein 10 jodta hai, isliye 210 print hota hai. Type dono baar `Payment` hai, object badal gaya hai.

Yahi wajah hai ki fee ka hisaab `main` mein nahi likha. Kal ko Card ki fee badle, to `Card` ka method badlega. Jo code `Payment` pe `charge` call karta hai, woh nahi badlega. Abstraction yahin dikhti hai: caller ko how nahi pata, what pata hai.
:::

:::qa
Printable extends Readable ka Note pe kya asar hai?
---
`Note` ko `Printable` implement karte hi `print` bhi likhna hai aur `read` bhi. `read` parent interface ka method hai. Inheritance of interfaces ka matlab hai ki upar wala contract neeche wale contract mein shamil ho jaata hai. Output mein pehle `read` print hota hai, phir `print`, kyunki `main` calls isi order mein hain.

Agar aap `Readable page = new Note()` likho, to `page.read()` chalega aur `page.print()` compile nahi hoga. Method object ke andar hai, par `Readable` type use dikhata nahi. Call usi method ki likho jo variable ke type pe maujood ho.
:::
