---
title: Java 8 to 21 Features
slug: java-8-to-21
section: java-core
description: A short map from lambdas to records, switch expressions, text blocks, and virtual threads.
tags: [java8, records, virtual-threads]
---

## Why it matters

Java ek hi din mein poori nahi badli. Java 8 ne lambdas, streams, aur `Optional` diye. Uske baad `var`, text blocks, switch expressions, records, aur sealed types aaye. Java 21 ne virtual threads ko standard banaya. Yeh chapter har release ka changelog nahi hai. Yeh ek nakshe hai, taaki aap feature ka naam suno to uski jagah timeline pe bata sako.

Is chapter mein teen sawal hain. Java 8 se aap pehle se kya le chuke ho, aur interface pe default method ka matlab kya hai? Java 11 se 17 ke beech `var`, text block, switch, record, aur sealed type roz ke code mein kaise dikhte hain? Java 21 ka virtual thread kya hai, aur beginner ko in sab mein se kaun sa tool abhi use karna chahiye?

Programs Java 21 pe chalte hain aur khatam hote hain. Record aur switch ek file mein hain. Sealed type doosri file mein hai. Text block teesri file mein hai. Virtual thread chauthi file mein hai. Lambda, stream, aur `Optional` ki poori class yahan dobara nahi hai. Woh pehle ke chapters ka kaam hai. Yahan sirf unki jagah aur unke aas paas ke naye tools hain.

## Definition

Java 8 ne lambdas aur stream pipeline jode. Baad ki releases ne var joda local variable ke liye jiska type compiler dekh sake, switch jo value de, text blocks, records, aur sealed types. Java 21 ne virtual threads jode: aisa thread jise block karna sasta hai, virtual-thread API se start, phir bhi wahi Runnable shape. Record fields ka transparent carrier hai. Sealed type un classes ki list hai jo use extend kar sakti hain.

## Example

Brute force anonymous classes aur java.util.Date pe rukta hai kyunki woh ab bhi compile ho jaate hain. Better step woh feature use karta hai jo boilerplate hataaye: lambda, record, text block. Optimal choice woh feature hai jo problem se mile. Record optimal hai us value ke liye jiski koi chhupi state na ho. Virtual thread optimal hai jab kaam IO pe block ho. Yeh CPU kaam tez nahi karta. var optimal tabhi hai jab type right-hand side pe saaf dikhe.

#### 1.2 Default methods on interfaces

Java 8 se pehle interface mein method ka body nahi hota tha. Sirf naam hota tha. Phir library ko ek problem aayi. `List` jaise purane interfaces pe naye methods chahiye the, jaise stream se judi madad. Agar nayi method bina body ke add hoti, to duniya ki har purani class toot jaati. Default method ne yeh bandh khol diya.

```text
interface Notifier {
    void send(String message);

    default void sendTwice(String message) {
        send(message);
        send(message);
    }
}
```

Yeh sketch hai, running file nahi. `send` ab bhi implementer ki zimmedari hai. `sendTwice` default hai: do baar `send` bulao. `ConsoleNotifier` jo sirf `send` likhe, use `sendTwice` apne aap mil jaata hai. Yeh inheritance ka naya ped nahi hai. Yeh interface ko aage badhane ka ek safe rasta hai.

Default method se interface ko ek chhoti utility de sakte ho. Use ek poori class mat bana dena. Fields aur constructor interface ka kaam nahi. Agar state chahiye, to class likho. Default method tab sahi hai jab woh doosri methods ko ek saaf tareeke se jodti hai, aur purane implementers ko majboor nahi karti.

#### 2.1 var, text blocks, switch

```text
var city = "Bengaluru";
```

```text
String text = """
        hello
        """;
```

```java ModernJava.java run
public class ModernJava {
    record Order(String id, int total) {}

    public static void main(String[] args) {
        // Record plus a switch expression. 90 lands in band 1.
        Order order = new Order("A1", 90);
        int band = switch (order.total()) {
            case 90 -> 1;
            case 100 -> 2;
            default -> 0;
        };
        System.out.println(order.id());
        System.out.println(band);
        System.out.println(order);
    }
}
```

**Expected output**

```output
A1
1
Order[id=A1, total=90]
```

#### 2.2 records and sealed

Record tab chuno jab object ek value hai: id, total, naam, page number. Record mat chuno jab object ka behaviour bada hai, ya fields method ke dauran badalti rehti hain. Entity jisme aap status update karte ho, ordinary class reh sakti hai. Record ko "har class ki jagah" mat laga dena. Woh form hai, naya OOP nahi.

Sealed type Java 17 ka hai. `sealed` kehta hai: is type ko sirf yeh classes implement kar sakti hain. `permits` unka naam likhta hai. `Result` sirf `Ok` ya `Err` ho sakta hai. Koi teesri class doosri file mein `implements Result` nahi likh sakti. Compiler list jaanta hai. Yahi list switch ko poora hone deti hai.

```java SealedDemo.java run
public class SealedDemo {
    sealed interface Result permits Ok, Err {}

    record Ok(int value) implements Result {}

    record Err(String message) implements Result {}

    public static void main(String[] args) {
        // Sealed switch knows Ok and Err. This value is Ok.
        Result result = new Ok(7);
        String kind = switch (result) {
            case Ok ok -> "ok " + ok.value();
            case Err err -> "err";
        };
        System.out.println(kind);
    }
}
```

**Expected output**

```output
ok 7
```

Text block wapas. Section 2.1 mein shape thi. Ab poori file chalti hai. Yeh is chapter ka teesra running program hai. String mein `hello` hai. `strip` kinaare ka whitespace hata deta hai. `println` ek line likhta hai.

```java BlockDemo.java run
public class BlockDemo {
    public static void main(String[] args) {
        // strip removes the leftover newline around the text block.
        String text = """
                hello
                """;
        System.out.println(text.strip());
    }
}
```

**Expected output**

```output
hello
```

#### 3.1 Virtual threads

```java VirtualDemo.java run
public class VirtualDemo {
    public static void main(String[] args) throws Exception {
        // ofVirtual starts a light thread. join waits until it prints.
        Thread worker = Thread.ofVirtual().start(() -> System.out.println("virtual"));
        worker.join();
        System.out.println("joined");
    }
}
```

**Expected output**

```output
virtual
joined
```

`Executors.newVirtualThreadPerTaskExecutor()` baad mein padh lena. Har task ko ek virtual thread milta hai. Is page pe ek `start` kaafi hai. Pehle ordinary thread aur `join` samajh lo, phir virtual ko "halka thread jo wait pe carrier chhodta hai" kehna seekho. Naam se aage badhne se pehle yeh ek line explain honi chahiye.

#### 3.2 What a beginner should actually use

Naye project ke liye JDK Java 25 rakho. Woh September 2025 se current LTS hai. Is site ke programs Java 21 pe check hue hain, jo ab bhi LTS hai. Code mein pehle woh cheezein use karo jinhe aap whiteboard pe ek minute mein samjha sako.

> Yaad rakho: Java 8 ne lambda, stream, aur `Optional` diye. Record data ka chhota class hai. Sealed list ko band karta hai. Virtual thread wait wale kaam ke liye halka thread hai. Jo feature aap explain nahi kar sakte, use abhi code mein mat daalo.

## Dry run

ModernJava A1 print karta hai. Woh token record hai ya switch result jo file ne banaya. Components padho aur bolo A aur 1 kaise jude. SealedDemo ok 7 print karta hai. Permitted child chala aur 7 uski value hai. BlockDemo hello print karta hai, text block ya string jo file ne jodi, bina ajeeb leading space ke agar strip chala. VirtualDemo virtual print karta hai. Task virtual thread pe chala aur woh word print kiya. Runnable platform thread jaisa hi shape hai.

## Common mistakes

- Field ya parameter pe var. Yeh local variables ke liye hai.
- Record ke andar chhupe mutable caches. Record ka point visible fields hain.
- CPU-bound loop pe ek virtual thread. Block hone wala kaam wajah hai.
- Sealed hierarchy aur phir doosri file mein naya child jo permits list mein nahi. Woh compile nahi hoga.

## Summary

- **1. Java 8 in one sitting.** Lambda, stream, aur `Optional` pehle ke chapters mein hain.
- **2. Java 11 to 17.** `var` Java 10 mein aaya, aur logon ne use Java 11 LTS pe pakda.
- **3. Java 21.** Java 21 se pehle har `Thread` ek platform thread thi, operating system ke thread se judi hui.
- Java 8 ne lambda, stream, aur `Optional` diye. Record data ka chhota class hai. Sealed list ko band karta hai. Virtual thread wait wale kaam ke liye halka thread hai. Jo feature aap explain nahi kar sakte, use abhi code mein mat daalo.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Lambda, stream, aur `Optional` kis release ke hain, aur unki poori detail is chapter mein kyun nahi hai?

:::answer
**Jawab:** Lambda, stream, aur `Optional` Java 8 ke hain. Unki poori detail is chapter mein isliye nahi hai kyunki pehle ke chapters unhe khol chuke hain. Yeh chapter naksha hai: kaun si release kaun sa tool laayi. Lambda inline likha hua function hai.

```java Java8FeaturesAnswer.java run
import java.util.List;
import java.util.Optional;

public class Java8FeaturesAnswer {
    public static void main(String[] args) {
        // Lambda, stream, and Optional arrived together in Java 8
        System.out.println(8);
        System.out.println(Optional.of("Bengaluru").orElse("x"));
        System.out.println(List.of("a").stream().count());
        System.out.println(Optional.empty().orElse("none"));
        System.out.println(List.of().stream().count());
    }
}
```

```output
8
Bengaluru
1
none
0
```
:::

2. Default method purani implementing class ko tootne se kaise bachata hai?

:::answer
**Jawab:** Default method purani implementing class ko tootne se isliye bachata hai kyunki naye interface method ka body pehle se hai. Jo class sirf purane methods implement karti thi, woh compile hoti rehti hai, aur woh body use mil jaati hai.

```java DefaultMethodAnswer.java run
public class DefaultMethodAnswer {
    interface Notifier {
        void send(String message);

        default int copies() {
            return 2;
        }
    }

    static class OldNotifier implements Notifier {
        public void send(String message) {
            System.out.println(message);
        }
    }

    public static void main(String[] args) {
        // The old class has no copies method. The interface default fills it in.
        Notifier notifier = new OldNotifier();
        notifier.send("ping");
        System.out.println(notifier.copies());
        System.out.println(notifier instanceof Notifier);
    }
}
```

```output
ping
2
true
```
:::

3. `var city = "Bengaluru"` ke baad `city` ka type kya hai, aur `var` field pe kyun nahi chalta?

:::answer
**Jawab:** `var city = "Bengaluru"` ke baad `city` ka type `String` hai. Compiler use initializer se padhta hai.

```java VarLocalAnswer.java run
public class VarLocalAnswer {
    public static void main(String[] args) {
        var city = "Bengaluru";
        // var is inferred here as String. A field would need the type written out.
        System.out.println(city);
        System.out.println(city.getClass().getSimpleName());
        var empty = "";
        System.out.println(empty.length());
    }
}
```

```output
Bengaluru
String
0
```
:::

## Interview Q&A

:::qa
Java 8 se beginner ko kaun se ideas pehle se yaad rakhne hain?
---
Lambda ek chhota behaviour hai jo aap method ko de sakte ho. Stream ek pipeline hai collection ke upar. `Optional` ek box hai jo value rakh sakta hai ya khali ho sakta hai. `java.time` bhi usi release ki library hai. Poori practice un chapters mein hai. Yahan unhe dobara nahi sikhaya gaya.
:::

:::qa
Interface pe default method kyun aaya?
---
Purane interface pe naya method bina body ke jodoge to har purani class tootegi. Default method ke paas body hoti hai. Jo class override nahi karti, use woh body mil jaati hai. Jo class alag chahti hai, woh override kar leti hai. Library is tarah aage badhti hai. Default method state nahi rakhta.
:::

:::qa
var likhne se Java dynamic kyun nahi ban jaata?
---
`var` sirf local variable ka left side chhupaata hai. Compiler right side dekh kar type fix kar deta hai. `var city = "Bengaluru"` ek `String` hai. Agli line mein number assign karoge to compile error aayega. Type gayab nahi hui. Naam do baar nahi likha.
:::

:::qa
Record ordinary class se alag kya hai?
---
Record ke components likhte hi compiler constructor, `id()` jaise accessors, `equals`, `hashCode`, aur `toString` bana deta hai. `ModernJava` ki aakhri line `Order[id=A1, total=90]` yahi generated `toString` hai. Setter nahi milta. Data badalna ho to naya record banao. Record chhote value objects ke liye hai. Jo object apni zindagi mein status badalta hai, use ordinary class rehne do.
:::

:::qa
Sealed type switch ko kaise poora bana deta hai?
---
`sealed` aur `permits` compiler ko bata dete hain ki `Result` sirf `Ok` aur `Err` hai. Switch un dono cases ko likh de to `default` ki zaroorat nahi rehti. Teesra type `permits` ke bina aa hi nahi sakta. `SealedDemo` `Ok(7)` pe `ok 7` print karta hai. Pattern wala `case Ok ok` Java 21 mein standard hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Lambda expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
2. [Record](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html)
3. [Switch expressions](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html)
4. [Virtual threads](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
5. [Text blocks in the language](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html)
6. [Java 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/index.html)
