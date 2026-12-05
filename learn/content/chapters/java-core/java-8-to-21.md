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

Backend job ka JDK aksar ek LTS hota hai. Java 17 lambi der raha. Java 21 ab woh LTS hai jise naye projects chunte hain. Is site ke examples Java 21 pe check hue hain. Aap purana blog padhoge to `var` ko magic samajh loge, ya record ko "sirf ek class" samajh loge. Yeh chapter woh confusion pehle hi hata deta hai.

## 1. Java 8 in one sitting

:::company
name: LinkedIn
hi: Ek system jaise LinkedIn ka Java service lambda, stream, aur Optional use kare. Yeh LinkedIn ka private JDK choice nahi hai.
en: A system like LinkedIn could use lambdas, streams, and Optional in a Java service. This is not a claim about LinkedIn's private JDK choice.
:::

:::steps
title: Java 8 tools
subtitle: Jaise LinkedIn ek Java service mein lambda use kare
nodes: Lambda | Stream | Optional
captions: small behaviour | pipeline | missing value
pill: ok | since Java 8
step: 1. Behaviour do | Lambda chhota function jaisa hai | focus: 0
step: 2. Missing value | Optional box value ya khaali dikhata hai | focus: 2
step: 3. Stream | Yeh node Stream hai. Picture mein iska kaam pipeline hai. | focus: 1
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
name: LinkedIn
hi: Ek system jaise LinkedIn ka Java service record se chhota data packet rakhe. Yeh LinkedIn ka private record schema nahi hai.
en: A system like LinkedIn could use a record for a small data packet in a Java service. This is not LinkedIn's private record schema.
:::

:::steps
title: Record as data
subtitle: Jaise LinkedIn ek Java service record use kare
nodes: Fields | Record | Switch
captions: id and total | value object | band
pill: ok | data held
step: 1. Record banao | Constructor components se data rakhta hai | focus: 1
step: 2. Switch chuno | Total ek band number pe map hota hai | focus: 2
step: 3. Fields | Yeh node Fields hai. Picture mein iska kaam id and total hai. | focus: 0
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
name: LinkedIn
hi: Ek system jaise LinkedIn ka Java service virtual threads use kare jab kaam network ka wait kare. Yeh LinkedIn ka private thread pool nahi hai.
en: A system like LinkedIn could use virtual threads in a Java service when work waits on the network. This is not LinkedIn's private thread pool.
:::

:::steps
title: Virtual threads
subtitle: Jaise LinkedIn ek Java service virtual thread use kare
nodes: Task | Virtual | Carrier
captions: waiting work | light thread | platform thread
pill: ok | for waiting work
step: 1. Halka thread | ofVirtual ek virtual thread start karta hai | focus: 0
step: 2. Join wait | main tab aage badhta hai jab worker print kar de | focus: 1
step: 3. Carrier | Yeh node Carrier hai. Picture mein iska kaam platform thread hai. | focus: 2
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
step: 3. join | - Data ke chhote packets ke liye record use karo, jaise . | focus: 2
step: 4. var city = "Bengaluru" | Badi mutable entity ke liye ordinary class rakho. | focus: 3
:::

JDK Java 21 rakho. LTS hai, aur is site ke programs usi pe chalte hain. Code mein pehle woh cheezein use karo jinhe aap whiteboard pe ek minute mein samjha sako.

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
`Optional` se shuru karo. Lambda, stream, aur `Optional` pehle ke chapters mein hain. Java 8 se pehle ek chhota behaviour pass karne ke liye poori anonymous class likhni padti thi. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. Default method purani implementing class ko tootne se kaise bachata hai?

:::answer
Sawal ke sample se shuru karo. Java 8 se pehle interface mein method ka body nahi hota tha. `List` jaise purane interfaces pe naye methods chahiye the, jaise stream se judi madad. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `var city = "Bengaluru"` ke baad `city` ka type kya hai, aur `var` field pe kyun nahi chalta?

:::answer
`var city = "Bengaluru"`, `city`, `var` se shuru karo. `var` Java 10 mein aaya, aur logon ne use Java 11 LTS pe pakda. Compiler right side dekh kar type nikaalta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `ModernJava` teesri line `Order[id=A1, total=90]` kyun print karta hai?

:::answer
`ModernJava`, `Order[id=A1, total=90]` se shuru karo. Switch expression ne purane switch ko ek value bana diya. `case 90 -> 1` ka matlab hai: agar total `90` hai to result `1` hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. Sealed `Result` mein `default` na hone ke baad bhi switch compile kaise ho jaata hai?

:::answer
`Result`, `default` se shuru karo. Java 8 se aap pehle se kya le chuke ho, aur interface pe default method ka matlab kya hai? Java 11 se 17 ke beech `var`, text block, switch, record, aur sealed type roz ke code mein kaise dikhte hain? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `BlockDemo` sirf `hello` kyun print karta hai?

:::answer
`BlockDemo`, `hello` se shuru karo. `main` khatam ho jaaye aur sirf virtual thread bachi ho, to JVM ruk sakti hai. `join` tab tak wait karta hai jab tak worker print na kar de. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. Virtual thread CPU ke bhaari loop ko tez kyun nahi karta, aur demo mein `join` kyun hai?

:::answer
`join` se shuru karo. Yeh CPU ke bhaari loop ko tez nahi karta. Agar kaam calculation hai, to virtual thread ka faayda chhota hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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
