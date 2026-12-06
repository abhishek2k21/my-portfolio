---
title: Java 8 to 21 Features
slug: java-8-to-21
section: java-core
description: A short map from lambdas to records, switch expressions, text blocks, and virtual threads.
tags: [java8, records, virtual-threads]
---

## Introduction

Java ek hi din mein poori nahi badli. Java 8 ne lambdas, streams, aur `Optional` diye. Uske baad `var`, text blocks, switch expressions, records, aur sealed types aaye. Java 21 ne virtual threads ko standard banaya. Yeh chapter har release ka changelog nahi hai. Yeh ek nakshe hai, taaki aap feature ka naam suno to uski jagah timeline pe bata sako.

Is chapter mein teen sawal hain. Java 8 se aap pehle se kya le chuke ho, aur interface pe default method ka matlab kya hai? Java 11 se 17 ke beech `var`, text block, switch, record, aur sealed type roz ke code mein kaise dikhte hain? Java 21 ka virtual thread kya hai, aur beginner ko in sab mein se kaun sa tool abhi use karna chahiye?

Programs Java 21 pe chalte hain aur khatam hote hain. Record aur switch ek file mein hain. Sealed type doosri file mein hai. Text block teesri file mein hai. Virtual thread chauthi file mein hai. Lambda, stream, aur `Optional` ki poori class yahan dobara nahi hai. Woh pehle ke chapters ka kaam hai. Yahan sirf unki jagah aur unke aas paas ke naye tools hain.

Backend job ka JDK aksar ek LTS hota hai. Java 17 lambi der raha. Java 21 bhi LTS hai, aur September 2025 se Java 25 woh LTS hai jise naye projects chunte hain. Is site ke examples Java 21 pe check hue hain, jo ab bhi ek supported LTS hai. Aap purana blog padhoge to `var` ko magic samajh loge, ya record ko "sirf ek class" samajh loge. Yeh chapter woh confusion pehle hi hata deta hai.

## 1. Java 8 in one sitting

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: java service lambda, stream, aur Optional use kare.
en: Google Maps uses lambdas, streams, and Optional in a Java service. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Java 8 tools
subtitle: Jaise Google Maps ek Java service mein lambda use kare
nodes: Lambda | Stream | Optional
captions: small behaviour | pipeline | missing value
pill: ok | since Java 8
step: 1. Behaviour do | Lambda chhota function jaisa hai | focus: 0
step: 3. Missing value | Optional box value ya khaali dikhata hai | focus: 2
step: 2. Stream | "Java 8 tools" mein Stream Lambda aur Optional ke beech hai. Neeche likha "pipeline" batata hai ki is stop pe kya dekhna hai: Stream ka matlab yahan pipeline hai. | focus: 1
:::

### 1.1 Lambda, stream, and Optional

:::steps
title: Lambda, stream, and Optional
subtitle: Jaise Lambda, stream, and Optional ko chhote example se trace karo
nodes: Optional | PoolDemo | () -> 21 | null
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Optional | Lambda, stream, aur pehle ke chapters mein hain. | focus: 0
step: 2. PoolDemo | Yahan unhe dobara seekhna nahi hai. | focus: 1
step: 3. () -> 21 | Sirf timeline pe unki jagah rakho. | focus: 2
step: 4. null | Java 8 se pehle ek chhota behaviour pass karne ke liye poori anonymous class likhni padti thi. | focus: 3
:::

Lambda, stream, aur `Optional` pehle ke chapters mein hain. Yahan unhe dobara seekhna nahi hai. Sirf timeline pe unki jagah rakho. Java 8 se pehle ek chhota behaviour pass karne ke liye poori anonymous class likhni padti thi. Lambda ne us behaviour ko ek chhote function jaisa bana diya. `PoolDemo` mein `() -> 21` wahi shape hai. Detail us chapter mein hai jahan functional interfaces hain.

Stream ek collection ke upar pipeline hai: filter, map, collect. Loop galat nahi ho jaata. Stream tab padhta hai jab steps ki line seedhi ho. Agar pipeline padhte waqt aap khud atak jao, to ordinary loop likho. Dono tools aapke paas hain. Java 8 ne stream ko standard library mein rakha, taaki har project apni alag library na dhundhe.

`Optional` ek box hai jo value rakh sakta hai ya khali ho sakta hai. Woh `null` ki jagah ek clearly naam wala result hai, jab method "shayad kuch nahi" kehna chahe. Har field ko `Optional` mat bana dena. Box tab use hota hai jab gayab hona result ka hissa ho. `null` check, empty box, aur exception, teenon alag iraade hain. Poori pehchaan us chapter mein hai. Yahan yaad itna hai: yeh teeno Java 8 ke hain, Java 21 ke naye chamatkar nahi.

Java 8 ne `java.time` bhi diya. Date ka purana `Date` aur `Calendar` ab naye code ki pehli choice nahi. Woh bhi pehle ke chapter ka topic hai. Is nakshe mein unhe ek line se yaad rakho, taaki aap "Java 8 matlab sirf lambda" na keh do. Release badi thi. Aapko roz teen cheezein dikhengi: lambda, stream, aur time ki nayi classes.

### 1.2 Default methods on interfaces

Java 8 se pehle interface mein method ka body nahi hota tha. Sirf naam hota tha. Phir library ko ek problem aayi. `List` jaise purane interfaces pe naye methods chahiye the, jaise stream se judi madad. Agar nayi method bina body ke add hoti, to duniya ki har purani class toot jaati. Default method ne yeh bandh khol diya.

Default method interface ke andar ek method hai jiske paas body hai, aur uspe `default` likha hai. Purani class jo interface implement karti hai, bina naye code ke compile rehti hai. Use default body mil jaati hai. Agar class ko alag behaviour chahiye, to woh method override kar deti hai. Naya code todta nahi. Purana code ek samajhdaar default se chalta rehta hai.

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

## 2. Java 11 to 17

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: java service record se chhota data packet rakhe.
en: Zomato uses a record for a small data packet in a Java service. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Record as data
subtitle: Jaise Zomato ek Java service record use kare
nodes: Fields | Record | Switch
captions: id and total | value object | band
pill: ok | data held
step: 2. Record banao | Constructor components se data rakhta hai | focus: 1
step: 3. Switch chuno | Total ek band number pe map hota hai | focus: 2
step: 1. Fields | "Record as data" mein Fields pehla stop hai, Record se pehle. Neeche likha "id and total" batata hai ki is stop pe kya dekhna hai: Fields ka matlab yahan id and total hai. | focus: 0
:::

### 2.1 var, text blocks, switch

:::steps
title: var, text blocks, switch
subtitle: Jaise var, text blocks, switch ko chhote example se trace karo
nodes: var | var city = "Bengaluru" | String | new ArrayList<String>()
captions: shuru | check | result | edge
pill: ok | trace
step: 1. var | Java 10 mein aaya, aur logon ne use Java 11 LTS pe pakda. | focus: 0
step: 2. var city = "Bengaluru" | Yeh local variable ke liye hai. | focus: 1
step: 3. String | Compiler right side dekh kar type nikaalta hai. | focus: 2
step: 4. new ArrayList<String>() | Baad mein usi variable mein number nahi daal sakte. | focus: 3
:::

`var` Java 10 mein aaya, aur logon ne use Java 11 LTS pe pakda. Yeh local variable ke liye hai. Compiler right side dekh kar type nikaalta hai. `var city = "Bengaluru"` ek `String` hai. Baad mein usi variable mein number nahi daal sakte. `var` dynamic typing nahi hai. Java phir bhi compile time pe type jaanti hai. Sirf aapne left side pe naam do baar nahi likha.

```text
var city = "Bengaluru";
```

`var` field pe nahi chalega. Bina initializer ke nahi chalega, kyunki compiler ko dekhna hai value kya hai. Method ke parameter pe nahi likhte. Wahan type ka naam hi contract hai. Local variable tab `var` se padhta hai jab right side pe type saaf dikhe, jaise `new ArrayList<String>()`. Agar right side `method()` hai aur naam se type nahi khulti, to type likh dena behtar hai. Padhne wale ko guess nahi karna chahiye.

Switch expression ne purane switch ko ek value bana diya. Arrow form mein fall-through nahi hota. `case 90 -> 1` ka matlab hai: agar total `90` hai to result `1` hai. `default` int ke liye chahiye, kyunki int ki saari values aapne likhi nahi. Neeche wali file record bhi dikhati hai. Record ki poori baat agle subsection mein hai. Yahan switch dekho: `90` band `1` banta hai, aur program teen line print karta hai.

Text block Java 15 ka hai. Teen double quotes se multi-line string likhte ho. Opening `"""` usi line pe khatam hota hai. Text agli line se shuru hota hai. Closing quotes indentation batati hain. `strip` aage piche ka whitespace hata deta hai, isliye beech ki newline print mein extra khali line nahi banati. Poori running file is chapter ki teesri file hai. Pehle switch wali file akeli apna output dikhaye, phir sealed, phir text block. Shape abhi yaad rakho.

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

Pehli line record ka `id()` hai. Getter ka purana naam `getId` yahan nahi hai. Record accessor component ka naam hota hai, parentheses ke saath. Doosri line switch ka result hai. `90` case `1` deta hai. `100` hota to `2` hota. Koi aur total hota to `0` hota. Teesri line record ka `toString` hai. Compiler yeh shape khud banata hai: `Order[id=A1, total=90]`. Aapne `toString` likha nahi.

`Order` is file ke andar nested record hai. Chhoti misaal ke liye yeh kaafi hai. Badi service mein record aksar apni file mein hota hai. Fields `id` aur `total` constructor se aate hain. `new Order("A1", 90)` wahi order hai. Baad mein total badalne ka setter nahi milta. Record data ko pakad ke rakhta hai. Badlaav chahiye to naya record banao.

### 2.2 records and sealed

Record ek class hai jiska kaam data rakhna hai. Java 16 se yeh standard hai. Compiler constructor, accessors, `equals`, `hashCode`, aur `toString` bana deta hai. Aap yeh sab haath se likh sakte ho, aur likhte waqt ek field bhool sakte ho. Record mein component list hi contract hai. `Order` ke do components hain, isliye barabari bhi un do pe hoti hai. Do orders tab equal hain jab id aur total dono match karein.

Record tab chuno jab object ek value hai: id, total, naam, page number. Record mat chuno jab object ka behaviour bada hai, ya fields method ke dauran badalti rehti hain. Entity jisme aap status update karte ho, ordinary class reh sakti hai. Record ko "har class ki jagah" mat laga dena. Woh form hai, naya OOP nahi.

Sealed type Java 17 ka hai. `sealed` kehta hai: is type ko sirf yeh classes implement kar sakti hain. `permits` unka naam likhta hai. `Result` sirf `Ok` ya `Err` ho sakta hai. Koi teesri class doosri file mein `implements Result` nahi likh sakti. Compiler list jaanta hai. Yahi list switch ko poora hone deti hai.

Neeche wale switch mein `case Ok ok` ek pattern hai. Yeh pattern matching switch Java 21 mein standard hai. Sealed ka idea 17 ka hai. Pattern wala switch is course ke JDK 21 pe bina preview flag ke chalta hai. Isliye file yahan hai. `Ok` ke andar `value()` milta hai. `Err` ke andar message hota, lekin is run mein result `Ok(7)` hai, isliye message wali line chalti nahi.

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

Output `ok 7` hai. `7` record ke andar ka value hai. Switch ne `Ok` pehchana, uske component ko `ok` naam diya, aur string jod di. `default` yahan nahi hai, kyunki `permits` mein sirf do naam hain aur dono cases likhe hain. Agar kal aap `permits` mein teesra type jodoge, to yeh switch tab tak compile nahi hoga jab tak aap teesra case na likho. Yahi sealed ka faayda hai. Gayab case chup chap `default` mein nahi girta.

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

Agar `strip` hata doge, to text block ke end ki newline `println` ki newline ke saath milkar ek khali line bana sakti hai. Is file mein `strip` hai, isliye output sirf `hello` hai. Text block tab use karo jab string sach mein kai lines ki ho, jaise ek chhota SQL ya ek sample JSON. Ek word ke liye ordinary quotes hi saaf hain. Yahan `hello` sirf shape dikhane ke liye hai.

## 3. Java 21

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: java service virtual threads use kare jab kaam network ka wait kare.
en: Swiggy uses virtual threads in a Java service when work waits on the network. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Virtual threads
subtitle: Jaise Swiggy ek Java service virtual thread use kare
nodes: Task | Virtual | Carrier
captions: waiting work | light thread | platform thread
pill: ok | for waiting work
step: 1. Halka thread | ofVirtual ek virtual thread start karta hai | focus: 0
step: 2. Join wait | main tab aage badhta hai jab worker print kar de | focus: 1
step: 3. Carrier | "Virtual threads" mein Carrier aakhri stop hai, Virtual ke baad. Neeche likha "platform thread" batata hai ki is stop pe kya dekhna hai: Carrier ka matlab yahan platform thread hai. | focus: 2
:::

### 3.1 Virtual threads

:::steps
title: Virtual threads
subtitle: Jaise Virtual threads ko chhote example se trace karo
nodes: Thread | main | join | virtual
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Thread | Java 21 se pehle har ek platform thread thi, operating system ke thread se judi hui. | focus: 0
step: 2. main | Bahut saari requests jo network ka wait karti hain, utni hi OS threads maang leti hain. | focus: 1
step: 3. join | Virtual thread JVM ka halka thread hai. | focus: 2
step: 4. virtual | Bahut saare virtual threads kuch platform threads ke upar chalte hain. | focus: 3
:::

Java 21 se pehle har `Thread` ek platform thread thi, operating system ke thread se judi hui. Bahut saari requests jo network ka wait karti hain, utni hi OS threads maang leti hain. OS thread mehnga hai. Virtual thread JVM ka halka thread hai. Bahut saare virtual threads kuch platform threads ke upar chalte hain. Jab virtual thread network pe wait karta hai, JVM us thread ko carrier se hata kar usi carrier pe doosra kaam chala sakti hai.

Yeh CPU ke bhaari loop ko tez nahi karta. Agar kaam calculation hai, to virtual thread ka faayda chhota hai. Faayda tab hai jab kaam ruk kar bahar ka wait karta hai: database, HTTP, file. Web server ki bahut si requests aisi hi hoti hain. Isliye Java 21 ki badi baat virtual threads hain. Ek chhoti file sirf shape dikhati hai. Woh load test nahi hai.

Virtual thread daemon hota hai. `main` khatam ho jaaye aur sirf virtual thread bachi ho, to JVM ruk sakti hai. Isliye neeche `join` hai. `join` tab tak wait karta hai jab tak worker print na kar de. Order fixed hai: pehle `virtual`, phir `joined`. Bina `join` ke chhoti `main` kabhi print se pehle khatam ho sakti hai. Demo mein wait zaroori hai.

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

`Thread.ofVirtual().start` worker ko chalu karta hai aur `Thread` reference de deta hai. Lambda ek line print karti hai. `join` uske baad hi `main` ko aage badhne deta hai. Doosri line `main` ki hai. Program band ho jaata hai. Pool wale chapter ka `ExecutorService` ab bhi zaroori hai jab aap rate limit aur queue chahte ho. Virtual thread ka matlab "pool hata do" nahi hai. Matlab yeh hai ki wait karne wala kaam ab sasta thread le sakta hai.

`Executors.newVirtualThreadPerTaskExecutor()` baad mein padh lena. Har task ko ek virtual thread milta hai. Is page pe ek `start` kaafi hai. Pehle ordinary thread aur `join` samajh lo, phir virtual ko "halka thread jo wait pe carrier chhodta hai" kehna seekho. Naam se aage badhne se pehle yeh ek line explain honi chahiye.

### 3.2 What a beginner should actually use

:::steps
title: What a beginner should actually use
subtitle: Jaise What a beginner should actually use ko chhote example se trace karo
nodes: Order | Optional | join | var city = "Bengaluru"
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Order | LTS hai, aur is site ke programs usi pe chalte hain. | focus: 0
step: 2. Optional | Code mein pehle woh cheezein use karo jinhe aap whiteboard pe ek minute mein samjha sako. | focus: 1
step: 3. join | - Data ke chhote packets ke liye record use karo, jaise Order. | focus: 2
step: 4. var city = "Bengaluru" | Badi mutable entity ke liye ordinary class rakho. | focus: 3
:::

Naye project ke liye JDK Java 25 rakho. Woh September 2025 se current LTS hai. Is site ke programs Java 21 pe check hue hain, jo ab bhi LTS hai. Code mein pehle woh cheezein use karo jinhe aap whiteboard pe ek minute mein samjha sako.

- Data ke chhote packets ke liye record use karo, jaise `Order`. Badi mutable entity ke liye ordinary class rakho.
- Switch expression use karo jab kuch values ka result chahiye aur fall-through nahi chahiye.
- Text block tab use karo jab string kai lines ki ho. Ek word ke liye ordinary quotes theek hain.
- Lambda aur stream tab use karo jab line seedhi dikhe. Uljha loop mat chhupao.
- `Optional` return tab karo jab value gayab ho sakti hai. Har field pe box mat lagao.
- Virtual thread tab try karo jab aap ordinary thread, `join`, aur pool pehle se samjhte ho. CPU loop ko virtual banakar tez mat samajhna.
- Preview flag wale features chhod do jab tak team unhe lena na maane. Interview mein standard feature batao.

> Yaad rakho: Java 8 ne lambda, stream, aur `Optional` diye. Record data ka chhota class hai. Sealed list ko band karta hai. Virtual thread wait wale kaam ke liye halka thread hai. Jo feature aap explain nahi kar sakte, use abhi code mein mat daalo.

## Summary

- **1. Java 8 in one sitting.** Lambda, stream, aur `Optional` pehle ke chapters mein hain.
- **2. Java 11 to 17.** `var` Java 10 mein aaya, aur logon ne use Java 11 LTS pe pakda.
- **3. Java 21.** Java 21 se pehle har `Thread` ek platform thread thi, operating system ke thread se judi hui.
- Java 8 ne lambda, stream, aur `Optional` diye. Record data ka chhota class hai. Sealed list ko band karta hai. Virtual thread wait wale kaam ke liye halka thread hai. Jo feature aap explain nahi kar sakte, use abhi code mein mat daalo.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Lambda, stream, aur `Optional` kis release ke hain, aur unki poori detail is chapter mein kyun nahi hai?

:::answer
**Jawab:** Lambda, stream, aur `Optional` Java 8 ke hain. Unki poori detail is chapter mein isliye nahi hai kyunki pehle ke chapters unhe khol chuke hain. Yeh chapter naksha hai: kaun si release kaun sa tool laayi.

Lambda inline likha hua function hai. Stream sequence pe pipeline hai. `Optional` woh dabba hai jo khaali bhi ho sakta hai aur bhara bhi. Java 8 ne teeno saath diye.

Pehli line `8` hai, release. `Optional.of("Bengaluru").orElse("x")` `Bengaluru` likhta hai. `List.of("a").stream().count()` `1` likhta hai. Khaali dabba default `none` likhta hai. Khaali list ka stream `0` likhta hai. Paanch lines release batati hain aur yeh ki tools chalte hain. Woh chapters ki doosri copy nahi.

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

**Edges:** Khaali stream 0 ginta hai. Ek element 1. `Optional.of(null)` throw karta hai, `empty()` gayab case hai aur default likhta hai. Is chapter ki had overview hai: yeh lines poori `Optional` ya stream API nahi.
:::

2. Default method purani implementing class ko tootne se kaise bachata hai?

:::answer
**Jawab:** Default method purani implementing class ko tootne se isliye bachata hai kyunki naye interface method ka body pehle se hai. Jo class sirf purane methods implement karti thi, woh compile hoti rehti hai, aur woh body use mil jaati hai.

Default method interface pe likha hua concrete method hai. Class use override kar sakti hai. Karna zaroori nahi, isliye purani class naye method se bachi rehti hai.

`Notifier` `send` bina body ke rakhta hai aur `copies` ka default 2 deta hai. `OldNotifier` sirf `send` implement karti hai. `main` `send("ping")` bulata hai, `ping` likhta hai. `copies()` `OldNotifier` pe likha hi nahi, default chalta hai, agli line `2`. Aakhri line `true` hai kyunki object `Notifier` hai. `copies` abstract hota to `OldNotifier` compile nahi hoti.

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

**Edges:** Ek purani class naya method seh leti hai. Khaali message `send` se jaata hai aur khaali line likhta hai. Class `copies` override karke doosra number de sakti hai. Had do interfaces ke default methods ka takrana hai: class ko body chunni padti hai. Bilkul naya abstract method, bina default, purani class todta hai.
:::

3. `var city = "Bengaluru"` ke baad `city` ka type kya hai, aur `var` field pe kyun nahi chalta?

:::answer
**Jawab:** `var city = "Bengaluru"` ke baad `city` ka type `String` hai. Compiler use initializer se padhta hai. `var` field pe nahi chalta, kyunki field ka type class ka hissa hai jise doosri files compile karti hain, aur `var` sirf us local variable pe allowed hai jiska initializer pehle se ho.

`var` dynamic type nahi hai. Variable ka ek fixed type rehta hai. Word sirf compiler ko right-hand side se woh type copy karne deta hai.

Initializer string literal hai, isliye `city` `String` hai. Pehli line `Bengaluru`. `getClass().getSimpleName()` `String` likhta hai. `var empty = ""` bhi `String` hai, length `0`. Field ko `var city` likhna illegal hai, is file mein nahi. `var mystery = null` bhi illegal hai, kyunki akele `null` se copy karne ko type nahi.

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

**Edges:** Khaali string bhi `String` hai, length 0. Ek word `Bengaluru` `String` hai. Bina target type ke `null` `var` ko initialize nahi kar sakta. Had field, parameter, ya return type hai: unpe type likhna padta hai. `var` local pe rehta hai.
:::

4. `ModernJava` teesri line `Order[id=A1, total=90]` kyun print karta hai?

:::answer
**Jawab:** Teesri line `Order[id=A1, total=90]` isliye hai kyunki record apne components se `toString` banata hai. Woh method kisi ne haath se nahi likha. Pehli line id `A1` hai. Doosri line band `1` hai, kyunki `total` 90 hai aur woh case 1 deta hai.

Record woh class hai jiska kaam named values rakhna hai. Compiler constructor, accessors, `equals`, `hashCode`, aur `toString` banata hai. Accessor yahan `id()` hai, haath se likha `getId` nahi.

`new Order("A1", 90)` do components rakhta hai. `order.id()` `A1` likhta hai. Switch 90 se milta hai, band `1` likhta hai. `println(order)` generated text use karta hai, teesri line `Order[id=A1, total=90]`. Total 100 band 2 chunta hai, woh check `2` likhta hai. Total 0 kisi listed case se nahi milta, default band 0 hai, aakhri line `0`.

```java RecordPrintAnswer.java run
public class RecordPrintAnswer {
    record Order(String id, int total) {}

    public static void main(String[] args) {
        Order order = new Order("A1", 90);
        int band = switch (order.total()) {
            case 90 -> 1;
            case 100 -> 2;
            default -> 0;
        };
        System.out.println(order.id());
        System.out.println(band);
        // The record prints its own components. Nobody wrote toString.
        System.out.println(order);
        System.out.println(new Order("A1", 100).total() == 100 ? 2 : 0);
        System.out.println(new Order("A1", 0).total() == 0 ? 0 : 1);
    }
}
```

```output
A1
1
Order[id=A1, total=90]
2
0
```

**Edges:** Ek record value ek generated line likhti hai. Khaali id `""` doge to `Order[id=, total=90]` jaisa print hoga. `null` id `Order[id=null, total=90]` likhega. Switch ki had woh total hai jo kisi listed case se na mile: `default` aur band 0. Setter nahi hai. Alag total naya `Order` hai.
:::

5. Sealed `Result` mein `default` na hone ke baad bhi switch compile kaise ho jaata hai?

:::answer
**Jawab:** Switch `default` ke bina isliye compile hota hai kyunki `Result` sealed hai aur `permits` sirf `Ok` aur `Err` ke naam likhta hai. Dono ka `case` hai, isliye type jo value allow karta hai woh cover hai.

Sealed ka matlab koi aur class `Result` implement nahi kar sakti jab tak `permits` mein na jud jaaye. Compiler poori list jaanta hai, switch exhaustive hai: legal kuch bacha nahi.

`label(new Ok(7))` `case Ok ok` se milta hai, `value()` 7 padhta hai, `ok 7` likhta hai. `label(new Err("missing"))` `case Err err` se milta hai, `err missing` likhta hai. `default` arm nahi hai. `permits` mein teesra type jod do aur switch aise hi chhod do, to compile tab tak fail hoga jab tak teesra `case` na ho. Bhoola hua case chupchap default mein nahi girta.

```java SealedSwitchAnswer.java run
public class SealedSwitchAnswer {
    sealed interface Result permits Ok, Err {}

    record Ok(int value) implements Result {}

    record Err(String message) implements Result {}

    static String label(Result result) {
        return switch (result) {
            case Ok ok -> "ok " + ok.value();
            case Err err -> "err " + err.message();
        };
    }

    public static void main(String[] args) {
        // permits lists only Ok and Err, so the switch needs no default
        System.out.println(label(new Ok(7)));
        System.out.println(label(new Err("missing")));
    }
}
```

```output
ok 7
err missing
```

**Edges:** Ek `Ok` `ok` aur number likhta hai. Khaali message `err ` likhta hai, space ke baad kuch nahi. `null` `Result` na `Ok` se milta hai na `Err` se, switch throw karta hai. Had naya permitted type hai: switch usi change mein badhna chahiye. Is file ke permits mein theek do type hain.
:::

6. `BlockDemo` sirf `hello` kyun print karta hai?

:::answer
**Jawab:** `BlockDemo` sirf `hello` isliye print karta hai kyunki `strip()` bachi hui indentation aur text block ke ant ki newline hata deta hai. `println` phir woh ek word aur apni newline likhta hai.

Text block triple quotes ke beech ka string hai. Line breaks rehte hain. Closing quotes yeh bhi tay karti hain kitna leading space sirf indentation tha. `strip` dono anton ka whitespace hata deta hai, aakhri newline bhi.

Incidental indentation hatne ke baad block ka content `hello` aur newline hai. `text.strip()` `hello` deta hai, newline ke bina. `println` woh word aur ek newline likhta hai. Screen pe sirf ek line hai, `hello`.

```java TextBlockHelloAnswer.java run
public class TextBlockHelloAnswer {
    public static void main(String[] args) {
        String text = """
                hello
                """;
        // strip removes the leftover newline, so println writes one line
        System.out.println(text.strip());
    }
}
```

```output
hello
```

**Edges:** Khaali text block strip ke baad khaali string hai, `println` phir khaali line likhta hai. Ek word ke liye text block zaroori nahi; ordinary quotes kaafi hain. `null` string pe `strip` nahi hota. Had `strip` bhoolna hai jab block newline pe khatam ho: `println` ek newline aur laga deta hai, `hello` ke neeche khaali line aa jaati hai.
:::

7. Virtual thread CPU ke bhaari loop ko tez kyun nahi karta, aur demo mein `join` kyun hai?

:::answer
**Jawab:** Virtual thread CPU ke bhaari loop ko tez nahi karta, kyunki woh loop carrier platform thread ko poori der busy rakhta hai. Faayda tab hai jab kaam wait kare, jaise socket pe, kyunki runtime virtual thread ko park karke carrier dobara use kar sakta hai. Demo mein `join` isliye hai taaki `main` worker ke print se pehle return na kare. Sirf virtual threads bachi hon to JVM nikal sakti hai.

Virtual thread halka thread hai jise JVM kuch platform threads pe schedule karti hai. Platform thread operating-system ke thread se juda hai. Carrier woh platform thread hai jo abhi us virtual thread ko chala raha hai.

`Thread.ofVirtual().start` lambda chalata hai jo `worker` likhta hai. `join` `main` ko tab tak rokta hai jab tak lambda return na kare. Agli line `main`. `isVirtual()` `true` likhta hai. Is file mein counting loop nahi, teesri line timing ka result nahi. Tight numeric loop ko virtual likh dene se hisaab tez nahi hota.

```java VirtualJoinAnswer.java run
public class VirtualJoinAnswer {
    public static void main(String[] args) throws Exception {
        Thread worker = Thread.ofVirtual().start(() -> System.out.println("worker"));
        // join keeps main alive until the virtual worker has printed
        worker.join();
        System.out.println("main");
        System.out.println(worker.isVirtual());
    }
}
```

```output
worker
main
true
```

**Edges:** Ek virtual thread ko bhi `join` chahiye agar `main` ko uska print dekhna hai. Zero `join` woh had hai jahan line gayab ho sakti hai, kyunki process nikal jaata hai. `null` task start nahi hoti. CPU-bound loop doosri had hai: virtual ka label use tez nahi karta.
:::

## Assignment

`BookNote.java` likho. Andar ek record `Book` ho, components `String title` aur `int pages`. `main` mein ek book banao, title `"Notes"` aur pages `120`. Ek switch expression pages pe likho: `120` ho to `"short"` return karo, `300` ho to `"long"`, baaki pe `"other"`. Pehle title print karo, phir switch ka result, phir book khud.

Example shape, quotes output mein nahi aayengi:

```text
Notes
short
Book[title=Notes, pages=120]
```

Rules:

- Record accessor `title()` aur `pages()` use karo. `getTitle` mat dhundho.
- Switch expression arrow form mein ho, taaki fall-through na ho.
- Virtual thread is assignment mein zaroori nahi. Pehle record aur switch haath se likho.
- Public class ka naam file ke naam se match kare.
- Program teen line de aur khatam ho.

Bonus: ek text block se `"short"` ki jagah koi doosri line mat banao. Bonus alag hai. Ek comment mein likho ki `Book` record Java 16 ka idea hai aur aapka JDK 21 use chalata hai.

## Q&A

:::qa
Java 8 se beginner ko kaun se ideas pehle se yaad rakhne hain?
---
Lambda ek chhota behaviour hai jo aap method ko de sakte ho. Stream ek pipeline hai collection ke upar. `Optional` ek box hai jo value rakh sakta hai ya khali ho sakta hai. `java.time` bhi usi release ki library hai. Poori practice un chapters mein hai. Yahan unhe dobara nahi sikhaya gaya.

Timeline ka kaam itna hai ki aap inhe Java 21 ka naya chamatkar na samjho. Yeh 2014 ke standard tools hain. Naye code mein inhe tab lo jab sentence seedha ho. Uljha hua loop chhupane ke liye stream mat likho.
:::

:::qa
Interface pe default method kyun aaya?
---
Purane interface pe naya method bina body ke jodoge to har purani class tootegi. Default method ke paas body hoti hai. Jo class override nahi karti, use woh body mil jaati hai. Jo class alag chahti hai, woh override kar leti hai. Library is tarah aage badhti hai.

Default method state nahi rakhta. Fields aur constructor chahiye to class likho. `sendTwice` jaise chhote helpers theek hain, kyunki woh `send` ko do baar bula dete hain. Interface ko ek chhupi hui god class mat bana dena.
:::

:::qa
var likhne se Java dynamic kyun nahi ban jaata?
---
`var` sirf local variable ka left side chhupaata hai. Compiler right side dekh kar type fix kar deta hai. `var city = "Bengaluru"` ek `String` hai. Agli line mein number assign karoge to compile error aayega. Type gayab nahi hui. Naam do baar nahi likha.

`var` field pe nahi chalta, bina value ke nahi chalta, aur parameter pe nahi likha jaata. Wahan padhne wale ko type saaf chahiye. Local jagah pe `var` tab theek hai jab `new` se type dikh raha ho. Agar right side dhundhli hai, to type ka naam likh do.
:::

:::qa
Record ordinary class se alag kya hai?
---
Record ke components likhte hi compiler constructor, `id()` jaise accessors, `equals`, `hashCode`, aur `toString` bana deta hai. `ModernJava` ki aakhri line `Order[id=A1, total=90]` yahi generated `toString` hai. Setter nahi milta. Data badalna ho to naya record banao.

Record chhote value objects ke liye hai. Jo object apni zindagi mein status badalta hai, use ordinary class rehne do. Har file ko record mat bana dena. `equals` components pe banta hai, isliye component list ko soch kar chuno. Ek bhooli hui field yahan chhupti nahi, kyunki list hi class ka chehra hai.
:::

:::qa
Sealed type switch ko kaise poora bana deta hai?
---
`sealed` aur `permits` compiler ko bata dete hain ki `Result` sirf `Ok` aur `Err` hai. Switch un dono cases ko likh de to `default` ki zaroorat nahi rehti. Teesra type `permits` ke bina aa hi nahi sakta. `SealedDemo` `Ok(7)` pe `ok 7` print karta hai.

Pattern wala `case Ok ok` Java 21 mein standard hai. Sealed type khud Java 17 se standard hai. Is course ka JDK 21 hai, isliye file preview flag ke bina chalti hai. Kal `permits` mein teesra naam jodoge to switch tab tak nahi chalega jab tak naya case na likho. Gayab case chup chap nahi girta.
:::

:::qa
Virtual thread aur platform thread mein farak kya hai?
---
Platform thread operating system ke thread se juda hai. Bahut saare wait karne wale kaam utne hi OS threads maangte hain, aur woh mehenge hain. Virtual thread JVM ka halka thread hai. Bahut virtual threads kuch carrier platform threads pe chalte hain. Wait pe JVM carrier ko doosre kaam pe laga sakti hai.

Yeh bhaari calculation ko tez nahi karta. Database aur HTTP jaise wait pe faayda hai. Virtual thread daemon hota hai, isliye `VirtualDemo` `join` karta hai. `main` pehle khatam ho to chhota program print se pehle ruk sakta hai. Output `virtual` phir `joined` hai, kyunki wait likha hai. Pool ka idea phir bhi alag hai. Queue aur limit chahiye to `ExecutorService` yaad rakho.
:::
